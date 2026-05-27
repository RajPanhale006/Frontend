async function getData() {
  const response =
    await fetch(
      "http://localhost:3000/api/products"
    );

  return response.json();
}

export default async function Page() {

  const products =
    await getData();

  return (
    <div>
      {products.map((p: any) => (
        <h1 key={p.id}>
          {p.name}
        </h1>
      ))}
    </div>
  );
}