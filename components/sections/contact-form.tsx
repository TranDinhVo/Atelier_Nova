'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" placeholder="Your name" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
      </div>
      <div className="grid gap-2">
        <Label>Topic</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Choose a topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="product">Product question</SelectItem>
            <SelectItem value="press">Press inquiry</SelectItem>
            <SelectItem value="studio">Studio collaboration</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="Tell us what you need" rows={6} required />
      </div>
      <Button type="submit" size="lg" className="w-fit">
        Send message
        <Send />
      </Button>
      {sent ? (
        <p className="rounded-md bg-muted p-4 text-sm text-muted-foreground">
          Demo message received. This frontend showcase does not submit to a backend.
        </p>
      ) : null}
    </form>
  )
}
