import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: (
        <>
          <img
            src="/icon.png"
            alt="Dastyare Social"
            className="size-6 rounded-md"
          />
          {appName}
        </>
      ),
    },
    githubUrl: "https://github.com/dastyare-social",
  };
}
