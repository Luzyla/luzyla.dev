import React from "react";
import { ButtonLink } from "../ButtonLink";
import { Image } from "../Image";
import { SocialMediaIcons } from "../SocialMediaIcons";
import { Link } from "../Link";

export function Hola() {
  return (
    <section className="seccion-hola" id="a-hola">
      <div className="contenedor-hola">
        <div className="texto-hola">
          <h3>Hello! I am</h3>
          <h1>Lucila Di Lorenzo</h1>
          <p className="p-hola">
            Software Engineer, Co-founder of{" "}
            <Link
              url="https://matecrew.com/"
              target="_blank"
              className="p-hola"
            >
              Mate Crew
            </Link>
            , and naturally curious!
          </p>
          <p className="p-hola p-hello2">
            With a scientific background and 6+ years of experience, I build
            websites and systems that scale, and I hack the bottlenecks along
            the way.
          </p>

          <ul className="button-section">
            <ButtonLink
              url="#a-proyectos"
              className="button"
              txtButton="SEE MY PROJECTS"
              classNameLink="icon-socialmedia"
            />
            <SocialMediaIcons contactMe={false} />
          </ul>
        </div>
        <picture className="img-hola-container">
          <Image
            className="img-hola"
            url="../images/LuzylaDev.png"
            txtAlt="Avatar Luzyla.dev"
          ></Image>
        </picture>
      </div>
    </section>
  );
}
