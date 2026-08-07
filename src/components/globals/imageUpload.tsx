"use client"

import React from "react"
import Image from "next/image"
import { CldUploadWidget } from "next-cloudinary"
import { UploadCloud, X, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageUploadProps {
  images: { url: string; isPrimary: boolean }[]
  onImageUpload: (url: string) => void
  onRemoveImage: (index: number) => void
  onSetPrimary: (index: number) => void
}

export default function ImageUpload({
  images,
  onImageUpload,
  onRemoveImage,
  onSetPrimary,
}: ImageUploadProps) {
  return (
    <div className="space-y-4">
      {/* Cloudinary Widget Upload Button */}
      <CldUploadWidget
        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "uzabuy_unsigned"}
        options={{
          maxFiles: 5,
          sources: ["local", "url", "camera"],
          clientAllowedFormats: ["png", "jpeg", "jpg", "webp"],
        }}
        onSuccess={(result: any) => {
          if (result?.info?.secure_url) {
            onImageUpload(result.info.secure_url)
          }
        }}
      >
        {({ open }) => (
          <div
            onClick={() => open()}
            className="border-2 border-dashed border-gray-300 dark:border-zinc-800 rounded-xs p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#30B54A] transition-colors bg-gray-50/50 dark:bg-gray-900/20"
          >
            <UploadCloud className="w-8 h-8 text-[#30B54A]" />
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Click to upload product images
            </p>
            <span className="text-[10px] text-gray-400">
              PNG, JPG, WEBP up to 10MB
            </span>
          </div>
        )}
      </CldUploadWidget>

      {/* Uploaded Images Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative group h-28 rounded-xs overflow-hidden border ${
                img.isPrimary
                  ? "border-[#30B54A] ring-2 ring-[#30B54A]/20"
                  : "border-gray-200 dark:border-zinc-800"
              }`}
            >
              <Image
                src={img.url}
                alt={`Product image ${idx + 1}`}
                fill
                className="object-cover"
              />

              {img.isPrimary && (
                <span className="absolute top-1 left-1 bg-[#30B54A] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-xs flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3" /> Main
                </span>
              )}

              {/* Action Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {!img.isPrimary && (
                  <button
                    type="button"
                    onClick={() => onSetPrimary(idx)}
                    className="bg-white/90 text-gray-900 text-[10px] font-bold px-2 py-1 rounded-xs hover:bg-white cursor-pointer"
                  >
                    Set Main
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveImage(idx)}
                  className="bg-red-600 text-white p-1 rounded-xs hover:bg-red-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}