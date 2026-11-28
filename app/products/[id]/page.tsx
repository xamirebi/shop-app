interface Props {
  params: Promise<{ id: string }>;
}
async function ProductPage({ params }: Props) {
  const { id } = await params;
  console.log(id)
  return <div>{id}</div>;
}
export default ProductPage;
