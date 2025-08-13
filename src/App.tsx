import "./App.css";

export default function App() {
  const products = [
    {
      name: "Canon 44",
      price: "R$ 900,00",
      img: "https://cdn.awsli.com.br/600x450/1545/1545522/produto/265475803/r7--18-150-q95oyyg8ny.jpg",
      link: "https://www.canon.com.br/"
    },
    {
      name: "Guitarra",
      price: "R$ 200,00",
      img: "https://cdn.awsli.com.br/2500x2500/1854/1854248/produto/310847027/93fd1f850a103975221b181930fc86c3-7nxcujncdu.jpg",
      link: "https://pt.aliexpress.com/item/1005007528851996.html?src=bing&aff_short_key=UneMJZVf"
    },
    {
      name: "Bola Mickey",
      price: "R$ 90,00",
      img: "https://images.tcdn.com.br/img/img_prod/1016614/bola_de_vinil_infantil_personagens_mickey_zippy_toys_41405_1_02f5d1534c87d60ad574a062f9bdcb33.jpg",
      link: "https://www.magazineluiza.com.br/bola-de-futebol-capelli-sport-disney-mickey-mouse-kids-tamanho-3/p/bg034bj6ee/"
    }
  ];

  return (
    <div className="product-list">
      {products.map((product, i) => (
        <a key={i} href={product.link} target="_blank" rel="noopener noreferrer" className="product">
          <img src={product.img} alt={product.name} width="150px" />
          <h3>{product.name}</h3>
          <p>{product.price}</p>
        </a>
      ))}
    </div>
  );
}
