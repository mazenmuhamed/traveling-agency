'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

import { Button } from './ui/button'
import { ActionTooltip } from './action-tooltip'

export function FAB() {
  const pathname = usePathname()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 1, ease: 'easeInOut' }}
      className={cn(
        'fixed right-6 z-50',
        pathname.includes('/details') ? 'bottom-22' : 'bottom-6',
      )}
    >
      <ActionTooltip tooltip="Your favorites">
        <Button asChild size="icon-lg" className="size-12 rounded-full">
          <Link href="/saved">
            <Heart className="size-6 fill-current" />
          </Link>
        </Button>
      </ActionTooltip>
    </motion.div>
  )
}
