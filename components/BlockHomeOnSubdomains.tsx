
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
 
export default async function BlockHomeOnSubdomains() {
    const headersList = await headers();
    const hostname = headersList.get('host');
    console.log(hostname!.split('.'));
    if (hostname!.split('.').length >= 2) { 
        redirect(`http://${hostname}/app`);
    }
    return (
        <div>
        </div>
    )
  }