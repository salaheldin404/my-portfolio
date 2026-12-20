"use client"

import type { Certificate } from "../types"
import { CertificateCard } from "./certificate-card"
import { ScrollReveal } from "@/modules/home/components/scroll-reveal"
import { getRowStaggerDelay, useResponsiveColumns } from "@/modules/home/hooks/use-responsive-columns"

type CertificatesGridProps = {
  certificates: Certificate[]
  shouldReduceMotion?: boolean
}

export const CertificatesGrid = ({ certificates, shouldReduceMotion = false }: CertificatesGridProps) => {
  const columns = useResponsiveColumns({ base: 1, md: 3, lg: 4 })

  return (
    <div className="grid gap-5 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
      {certificates.map((certificate, index) => (
        <ScrollReveal
          key={certificate.id}
          distance={20}
          delay={getRowStaggerDelay(index, columns, 0.1)}
          shouldReduceMotion={shouldReduceMotion}
          className="break-inside-avoid h-full"
        >
          <CertificateCard
            certificate={certificate}
            shouldReduceMotion={shouldReduceMotion}
          />
        </ScrollReveal>
      ))}
    </div>
  )
}