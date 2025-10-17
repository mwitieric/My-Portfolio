import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main className="">
      <h1 className="font-bold text-3xl">ERIC MWITI</h1>
      <div className="gap-8 mt-40">
        <h2 className="font-bold text-5xl">
          Hi, I'm Eric Mwiti.I bulid websites that actually work
        </h2>
        <h3>Do you desire the best website you can posibbly have ?</h3>
      </div>

      <div>
        About Me I am a fullstack developer based in Nairobi,Kenya.I help my
        clients Improve their online presence by building them fantastic
        websites with great SEO.
      </div>
    </main>
  );
}
