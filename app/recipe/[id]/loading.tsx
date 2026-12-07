export default function LoadingRecipe() {
  return (
    <main className="page-shell" aria-busy="true">
      <p className="hero__description" role="status">
        Loading recipe…
      </p>
    </main>
  );
}
