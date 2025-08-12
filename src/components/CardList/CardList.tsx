// components/CardList/CardList.tsx
import style from "./CardList.module.css";
import { Card } from "../Card/Card";
import type { Launch } from "../../type/types";

type CardListProps = {
  launches: Launch[];
  onSeeMore: (launch: Launch) => void;
};

export const CardList = ({ launches, onSeeMore }: CardListProps) => {
  return (
    <div className={style.cardList}>
      {launches.map((launch) => (
        <Card key={launch.mission_name} launch={launch} onSeeMore={onSeeMore} />
      ))}
    </div>
  );
};
