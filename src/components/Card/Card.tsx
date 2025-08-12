// components/Card/Card.tsx
import style from "./Card.module.css";
import type { Launch } from "../../type/types";

type CardProps = {
  launch: Launch;
  onSeeMore: (launch: Launch) => void;
};

export const Card = ({ launch, onSeeMore }: CardProps) => {
  return (
    <article className={style.card}>
      <img
        className={style.card__img}
        src={launch.links?.mission_patch_small || ""}
        alt={launch.mission_name}
      />
      <div className={style.card__info}>
        <h2>{launch.mission_name}</h2>
        <p>{launch.rocket?.rocket_name || "Unknown Rocket"}</p>
      </div>
      <button className={style.card__button} onClick={() => onSeeMore(launch)}>
        See more
      </button>
    </article>
  );
};
