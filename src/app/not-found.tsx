import { Container, Cta } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-script text-masthead-sm text-maroon md:text-masthead">Page not found</p>
      <p className="mt-6 text-nav text-muted">The story you’re looking for may have moved or never went to print.</p>
      <div className="mt-10">
        <Cta href="/">Back to News</Cta>
      </div>
    </Container>
  );
}
