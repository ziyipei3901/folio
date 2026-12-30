// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import styles from "./ProjectTile.module.scss";
import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";
import { IProject } from "../../constants";

const ProjectTile = ({
  project,
  animationEnabled,
}: {
  project: IProject;
  animationEnabled: boolean;
}) => {
  const projectCard = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (projectCard.current) {
      VanillaTilt.init(projectCard.current, {
        max: 5,
        speed: 400,
        glare: true,
        "max-glare": 0.15,
        gyroscope: false,
      });
    }
  }, []);

  return (
    <div
      className="overflow-hidden rounded-3xl snap-start"
      style={{
        maxWidth: animationEnabled
          ? "calc(100vw - 2rem)"
          : "calc(100vw - 4rem)",
      }}
    >
      <div
        ref={projectCard}
        className={`${styles.ProjectTile} rounded-3xl p-8 flex flex-col justify-between max-w-full`}
        style={{
          background: `linear-gradient(120deg, ${project.gradient[0]}, ${project.gradient[1]})`,
        }}
      >
        <div>
          <h3 className="text-3xl font-bold text-[#163656]">
            {project.name}
          </h3>

          <p className="text-lg text-[#426382] mt-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
  {project.demoUrl && (
    <a
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#216A9A] text-white rounded-lg px-4 py-2 text-sm hover:opacity-80"
    >
      Live Demo
    </a>
  )}

  {project.sourceUrl && (
    <a
      href={project.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="border border-[#216A9A] text-[#216A9A] rounded-lg px-4 py-2 text-sm hover:bg-white"
    >
      Source Code
    </a>
  )}
</div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.tech.map((item) => (
            <span
              key={item}
              className="bg-[#F6FBFF] text-[#115D93] rounded-full px-4 py-2 text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectTile;
