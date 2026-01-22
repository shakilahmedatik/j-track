import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
const Home = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <section className="container mx-auto px-4 py-32"></section>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-black mb-6 text-6xl font-bold">
            A Better Way To Track Your Job Applications
          </h1>
          <p className="text-muted-foreground mb-10 text-xl">
            Never lose track of an opportunity again. J_Track helps you stay
            organized, focused, and ahead in your job search.
          </p>
          <div className="flex flex-col items-center gap-4">
            <Button
              size={'lg'}
              className="h-12 px-8 text-lg font-medium cursor-pointer"
            >
              Start For Free <ArrowRight />
            </Button>
            <p className="text-sm text-muted-foreground">
              Free Forever. No Credit Card Required.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
