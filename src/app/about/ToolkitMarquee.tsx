import { FaFigma, FaJira, FaSlack } from "react-icons/fa6";
import { SiAnthropic, SiNotion, SiMiro, SiHotjar } from "react-icons/si";
import { BsOpenai } from "react-icons/bs";
import type { IconType } from "react-icons";
import styles from "./ToolkitMarquee.module.scss";

type Tool = {
  name: string;
  Icon?: IconType;
  color?: string;
  logo?: string;
};

const coreTools: Tool[] = [
  { name: "Figma", Icon: FaFigma, color: "#a259ff" },
  { name: "Claude", Icon: SiAnthropic, color: "#d97757" },
  { name: "ChatGPT", Icon: BsOpenai },
  { name: "FigJam", color: "#9747ff" },
  { name: "Jira", Icon: FaJira, color: "#2684ff" },
];

const supportingTools: Tool[] = [
  { name: "Miro", Icon: SiMiro, color: "#b89b00" },
  { name: "Hotjar", Icon: SiHotjar, color: "#ff3c00" },
  { name: "Lyssna", logo: "https://www.google.com/s2/favicons?domain=lyssna.com&sz=64" },
  { name: "Lookback", logo: "https://www.google.com/s2/favicons?domain=lookback.com&sz=64" },
  { name: "Maze", logo: "https://www.google.com/s2/favicons?domain=maze.co&sz=64" },
  { name: "Zeroheight", logo: "https://www.google.com/s2/favicons?domain=zeroheight.com&sz=64" },
  { name: "Lovable", logo: "https://lovable.dev/favicon.svg" },
  {
    name: "Google Workspace",
    logo: "https://www.google.com/s2/favicons?domain=workspace.google.com&sz=64",
  },
  {
    name: "Adobe Creative Cloud",
    logo: "https://www.google.com/s2/favicons?domain=creativecloud.adobe.com&sz=64",
  },
  { name: "Notion", Icon: SiNotion },
  { name: "Slack", Icon: FaSlack, color: "#b45cb3" },
];

function ToolTile({ tool }: Readonly<{ tool: Tool }>) {
  const { name, Icon, color, logo } = tool;
  return (
    <li className={styles.tile} title={name}>
      {!logo && <span className={styles.srOnly}>{name}</span>}
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={name}
          width={24}
          height={24}
          style={{ objectFit: "contain" }}
          referrerPolicy="no-referrer"
        />
      ) : Icon ? (
        <Icon aria-hidden="true" style={{ color }} />
      ) : (
        <span aria-hidden="true" className={styles.wordmark} style={{ color }}>
          {name}
        </span>
      )}
    </li>
  );
}

export function ToolkitMarquee() {
  return (
    <div className={styles.toolkit}>
      <input
        type="checkbox"
        id="pause-toolkit"
        className={styles.pause}
        aria-label="Pause toolkit animation"
      />
      <ul className={styles.core} aria-label="Core tools">
        {coreTools.map((tool) => (
          <ToolTile key={tool.name} tool={tool} />
        ))}
      </ul>
      <div className={styles.rows}>
        <div className={styles.row}>
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <ul
                className={styles.group}
                key={copy}
                aria-label="Supporting tools"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {supportingTools.map((tool) => (
                  <ToolTile key={tool.name} tool={tool} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.heading}>
        <h2>My evolving toolkit</h2>
        <label htmlFor="pause-toolkit" className={styles.control}>
          <span className={styles.pauseText}>Pause</span>
          <span className={styles.playText}>Play</span>
        </label>
      </div>
    </div>
  );
}
