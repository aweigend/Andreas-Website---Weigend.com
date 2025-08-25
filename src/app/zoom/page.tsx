import { redirect } from 'next/navigation'

export default function ZoomPage() {
  // This will perform a server-side redirect to the Zoom meeting
  redirect('https://zoom.us/j/6509065906')
}
