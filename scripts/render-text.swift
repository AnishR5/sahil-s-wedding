// Renders one line of text to a transparent PNG with CoreText, which shapes
// Devanagari properly (the link-preview renderer can't: it drops the ि reordering
// and conjuncts). Used by scripts/og-hindi.py.
//   swift scripts/render-text.swift <font.ttf> <px> <#RRGGBB> <text> <out.png>
import CoreText
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
let (fontPath, px, hex, text, out) = (a[1], CGFloat(Double(a[2])!), a[3], a[4], a[5])
let scale: CGFloat = 2

let descs = CTFontManagerCreateFontDescriptorsFromURL(URL(fileURLWithPath: fontPath) as CFURL) as! [CTFontDescriptor]
let font = CTFontCreateWithFontDescriptor(descs[0], px * scale, nil)
let v = Int(hex.dropFirst(), radix: 16)!
let color = CGColor(red: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255, blue: CGFloat(v & 255) / 255, alpha: 1)
let str = NSAttributedString(string: text, attributes: [kCTFontAttributeName as NSAttributedString.Key: font, kCTForegroundColorAttributeName as NSAttributedString.Key: color])
let line = CTLineCreateWithAttributedString(str)
var ascent: CGFloat = 0, descent: CGFloat = 0, leading: CGFloat = 0
let width = CGFloat(CTLineGetTypographicBounds(line, &ascent, &descent, &leading))
let pad = px * scale * 0.12
let W = Int(ceil(width + pad * 2)), H = Int(ceil(ascent + descent + pad * 2))
let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.textPosition = CGPoint(x: pad, y: pad + descent)
CTLineDraw(line, ctx)
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
CGImageDestinationFinalize(dest)
