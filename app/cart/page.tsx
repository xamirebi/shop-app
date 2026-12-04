async function Cart() {
  fetch("https://sandbox.mockerito.com/ecommerce/api/products")
    .then((response) => response.json())
    .then((data) => console.log(data));
  return <></>;
}

export default Cart;
