import { redirect } from 'next/navigation'

export default function FilesPage() {
  // This will perform a server-side redirect to the Google Drive folder
  redirect('https://drive.google.com/drive/folders/1pH9NPqOnMwJcFYeP9m8MddfGTpJI5wwj')
}
