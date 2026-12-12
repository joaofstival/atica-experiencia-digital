// Remove o fundo de uma foto usando o Vision do macOS (sem downloads, sem serviços externos).
//
// Uso:
//   swift scripts/cutout.swift <entrada.jpg|png> <saida.png> [--crop] [--instance N]
//
//   --crop        recorta a imagem final no contorno do objeto (sem margens transparentes)
//   --instance N  usa só o objeto N (1, 2, ...) quando o Vision encontra mais de um; padrão: todos
//
// Saída: PNG com canal alfa. Depois, se quiser WebP:
//   node scripts/optimize-media.mjs saida.png saida.webp
//
// Requer macOS 14+ (VNGenerateForegroundInstanceMaskRequest).

import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

func fail(_ message: String) -> Never {
    FileHandle.standardError.write((message + "\n").data(using: .utf8)!)
    exit(1)
}

var args = Array(CommandLine.arguments.dropFirst())
guard args.count >= 2 else {
    fail("uso: swift scripts/cutout.swift <entrada> <saida.png> [--crop] [--instance N]")
}
let inputPath = args.removeFirst()
let outputPath = args.removeFirst()
var crop = false
var onlyInstance: Int? = nil
while !args.isEmpty {
    let flag = args.removeFirst()
    switch flag {
    case "--crop": crop = true
    case "--instance":
        guard let value = args.first, let n = Int(value) else { fail("--instance precisa de um número") }
        args.removeFirst()
        onlyInstance = n
    default: fail("opção desconhecida: \(flag)")
    }
}

let inputURL = URL(fileURLWithPath: inputPath)
guard let source = CGImageSourceCreateWithURL(inputURL as CFURL, nil),
      let cgImage = CGImageSourceCreateImageAtIndex(source, 0, nil) else {
    fail("não consegui abrir \(inputPath)")
}

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
do {
    try handler.perform([request])
} catch {
    fail("Vision falhou: \(error.localizedDescription)")
}
guard let observation = request.results?.first else {
    fail("nenhum objeto em primeiro plano encontrado")
}

let instances: IndexSet
if let n = onlyInstance {
    guard observation.allInstances.contains(n) else {
        fail("instância \(n) não existe; disponíveis: \(Array(observation.allInstances))")
    }
    instances = IndexSet(integer: n)
} else {
    instances = observation.allInstances
}
FileHandle.standardError.write("objetos encontrados: \(observation.allInstances.count) → usando \(Array(instances))\n".data(using: .utf8)!)

let masked: CVPixelBuffer
do {
    masked = try observation.generateMaskedImage(ofInstances: instances, from: handler, croppedToInstancesExtent: crop)
} catch {
    fail("falha ao gerar a máscara: \(error.localizedDescription)")
}

let ciImage = CIImage(cvPixelBuffer: masked)
let context = CIContext()
guard let colorSpace = CGColorSpace(name: CGColorSpace.sRGB),
      let outCG = context.createCGImage(ciImage, from: ciImage.extent, format: .RGBA8, colorSpace: colorSpace) else {
    fail("falha ao converter a imagem")
}

let outputURL = URL(fileURLWithPath: outputPath)
guard let destination = CGImageDestinationCreateWithURL(outputURL as CFURL, UTType.png.identifier as CFString, 1, nil) else {
    fail("não consegui criar \(outputPath)")
}
CGImageDestinationAddImage(destination, outCG, nil)
guard CGImageDestinationFinalize(destination) else {
    fail("falha ao gravar \(outputPath)")
}
print("ok → \(outputPath) (\(outCG.width)×\(outCG.height))")
