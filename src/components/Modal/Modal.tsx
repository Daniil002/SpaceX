import { createPortal } from "react-dom";
import style from "./Modal.module.css";
import type { Launch } from "../../type/types";

type ModalProps = {
  launch: Launch;
  onClose: () => void;
};

export const Modal = ({ launch, onClose }: ModalProps) => {
  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return createPortal(
    <div className={style.overlay} onClick={onClose}>
      <article
        className={style.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{launch.mission_name}</h3>
        <img
          className={style.modal__img}
          src={launch.links?.mission_patch || ""}
          alt={launch.mission_name}
        />
        <div className={style.modal__info}>
          <p>Mission name:</p>
          <p>{launch.mission_name}</p>
        </div>
        <div className={style.modal__info}>
          <p>Rocket name:</p>
          <p>{launch.rocket?.rocket_name || "Unknown Rocket"}</p>
        </div>
        <p className={style.details__title}>Details</p>
        <p className={style.details__text}>{launch.details || "No details"}</p>
      </article>
    </div>,
    modalRoot
  );
};
