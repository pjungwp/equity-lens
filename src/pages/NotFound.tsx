import { Link } from 'react-router-dom'
import { PageHeader } from '../components/shared/PageHeader'

export default function NotFound() {
  return (
    <PageHeader title="Page not found">
      That page does not exist.{' '}
      <Link to="/" className="font-medium text-learn underline">
        Go to the home page
      </Link>
      .
    </PageHeader>
  )
}
