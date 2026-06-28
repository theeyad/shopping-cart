import Card from "@/components/Card/Card";
import BleuAvif from "../assets/BLEU.avif";
import BleuWebp from "../assets/BLEU.webp";
import DolceAvif from "../assets/Dolce&Gabbana.avif";
import DolceWebp from "../assets/Dolce&Gabbana.webp";
import FotoAvif from "../assets/Foto Producto con IA.avif";
import FotoWebp from "../assets/Foto Producto con IA.webp";
import KilianAvif from "../assets/kilian.avif";
import KilianWebp from "../assets/kilian.webp";
import SpiceAvif from "../assets/Spicebomb Extreme Viktor&Rolf.avif";
import SpiceWebp from "../assets/Spicebomb Extreme Viktor&Rolf.webp";
import TeaAvif from "../assets/tea.avif";
import TeaWebp from "../assets/tea.webp";
import TomAvif from "../assets/Tom Ford Oud Wood.avif";
import TomWebp from "../assets/Tom Ford Oud Wood.webp";
import VersaceAvif from "../assets/VERSACE.avif";
import VersaceWebp from "../assets/VERSACE.webp";

export default function ProductsPage() {
  return (
    <>
      <div className="intro w-full text-center px-4 py-10">
        <h1 className="capitalize text-5xl">welcome to our store</h1>
        <p className="capitalize text-2xl mt-2">all your needs in one place.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 px-4 pb-10">
        <Card
          imageAvif={DolceAvif}
          imageWebp={DolceWebp}
          productName="Dolce"
          description="Feel The Nature."
          price="$30.00"
        />
        <Card
          imageAvif={BleuAvif}
          imageWebp={BleuWebp}
          productName="Bleu"
          description="Be The Ice."
          price="$35.00"
        />
        <Card
          imageAvif={FotoAvif}
          imageWebp={FotoWebp}
          productName="Foto"
          description="Be The Fire."
          price="$35.00"
        />
        <Card
          imageAvif={KilianAvif}
          imageWebp={KilianWebp}
          productName="Kilian"
          description="No Fear."
          price="$25.00"
        />
        <Card
          imageAvif={SpiceAvif}
          imageWebp={SpiceWebp}
          productName="Spice"
          description="In Action."
          price="$25.00"
        />
        <Card
          imageAvif={TeaAvif}
          imageWebp={TeaWebp}
          productName="Tea"
          description="Smells As It Tastes."
          price="$40.00"
        />
        <Card
          imageAvif={TomAvif}
          imageWebp={TomWebp}
          productName="Tom"
          description="No Escape."
          price="$35.00"
        />
        <Card
          imageAvif={VersaceAvif}
          imageWebp={VersaceWebp}
          productName="Versace"
          description="This Is Sparta."
          price="$40.00"
        />
      </div>
    </>
  );
}
