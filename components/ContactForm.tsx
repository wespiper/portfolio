import React from 'react'

export default function ContactForm() {
  return (
    <form className="mx-auto w-full max-w-xl space-y-4 rounded-lg border border-lightgray bg-white p-6 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-primary">Name</label>
        <input className="mt-1 w-full rounded-md border border-lightgray px-3 py-2 focus:border-secondary focus:outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-primary">Email</label>
        <input type="email" className="mt-1 w-full rounded-md border border-lightgray px-3 py-2 focus:border-secondary focus:outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-primary">Message</label>
        <textarea rows={4} className="mt-1 w-full rounded-md border border-lightgray px-3 py-2 focus:border-secondary focus:outline-none" />
      </div>
      <button type="submit" className="rounded-md bg-secondary px-4 py-2 font-medium text-white hover:brightness-110">Send</button>
    </form>
  )
}

