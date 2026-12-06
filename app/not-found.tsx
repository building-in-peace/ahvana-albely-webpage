import { basePath } from "@/lib";
export default function NotFound() {
  return (
    <section className="section wrap narrow">
      <h1>This door opens onto nothing yet.</h1>
      <p><a href={`${basePath}/`}>Back to the house</a></p>
    </section>
  );
}
