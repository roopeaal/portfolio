import {
  siAndroid, siC, siGit, siLinux, siMqtt, siMysql, siPython, siRaspberrypi,
  siReact, siTypescript,
} from "simple-icons";

type Evidence = { project: string } | { certificate: string; course: string };
export type Skill = {
  name: string;
  body: string;
  ink: string;
  icon: string;
  example: string;
} & Evidence;

const lab = "multi-platform-iot-security-lab";
const web = "portfolio-site";
const game = "aircraft-game-python-react";
const pulse = "heart-rate-monitor";
const dispenser = "pill-dispenser-pico";

// These two marks come from simple-icons v9.21.0 (CC0), icons/microsoftazure.svg
// and icons/docker.svg. This preserves the familiar whale with containers.
const azureMark = "M22.379 23.343a1.62 1.62 0 0 0 1.536-2.14v.002L17.35 1.76A1.62 1.62 0 0 0 15.816.657H8.184A1.62 1.62 0 0 0 6.65 1.76L.086 21.204a1.62 1.62 0 0 0 1.536 2.139h4.741a1.62 1.62 0 0 0 1.535-1.103l.977-2.892 4.947 3.675c.28.208.618.32.966.32m-3.084-12.531 3.624 10.739a.54.54 0 0 1-.51.713v-.001h-.03a.54.54 0 0 1-.322-.106l-9.287-6.9h4.853m6.313 7.006c.116-.326.13-.694.007-1.058L9.79 1.76a1.722 1.722 0 0 0-.007-.02h6.034a.54.54 0 0 1 .512.366l6.562 19.445a.54.54 0 0 1-.338.684";
const dockerMark = "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z";

// All marks use a 24 × 24 viewBox, shared by the accessible index and the sphere material.
export const skills: Skill[] = [
  {
    name: "Networking", body: "#27c9be", ink: "#042b39",
    icon: "M8 1h8v6h-3v3h9v7h2v6h-6v-6h2v-5h-7v5h2v6H9v-6h2v-5H4v5h2v6H0v-6h2v-7h9V7H8z",
    example: "I tested the same network on four lab platforms and compared how easily our team could reproduce the setup.",
    project: lab,
  },
  {
    name: "Python", body: "#285ca7", ink: "#fff3ba", icon: siPython.path,
    example: "I used Flask and geopy to turn country coordinates into distance and direction hints after each guess.",
    project: game,
  },
  {
    name: "Raspberry Pi", body: "#db255f", ink: "#fff6ee", icon: siRaspberrypi.path,
    example: "I programmed a Pico W to read a pulse sensor, calculate heart rate and update an OLED display every five seconds.",
    project: pulse,
  },
  {
    name: "AWS", body: "#ffad21", ink: "#1d273b",
    icon: "M6 17a5.5 5.5 0 0 1-.7-10.95A7.1 7.1 0 0 1 18.5 8a4.5 4.5 0 0 1 0 9H6ZM2 18q9 5 18 .4l-1.6-.4 3.8-.5-1.3 3.6-.4-1.5Q11 26 2 18",
    example: "I completed 60 hours of cloud architecture training through AWS Academy.",
    certificate: "aws-cloud-architecting", course: "AWS Cloud Architecting",
  },
  {
    name: "React", body: "#1b3754", ink: "#6ae9ff", icon: siReact.path,
    example: "I built the interactive network diagram and made each project open in its own shareable view.",
    project: web,
  },
  {
    name: "MQTT", body: "#8549b9", ink: "#fff4ff", icon: siMqtt.path,
    example: "Our Pico W firmware includes MQTT and Wi-Fi connection functions alongside the on-device measurements.",
    project: pulse,
  },
  {
    name: "C", body: "#dae8f8", ink: "#243c84", icon: siC.path,
    example: "I wrote motor control firmware and saved the dispenser position in EEPROM so it could recover after a power cut.",
    project: dispenser,
  },
  {
    name: "Linux", body: "#ffcf49", ink: "#151d29", icon: siLinux.path,
    example: "I used tcpdump and iptables logs to check which traffic reached the IoT device after we applied firewall rules.",
    project: lab,
  },
  {
    name: "TypeScript", body: "#2375dc", ink: "#ffffff", icon: siTypescript.path,
    example: "I defined the project data for this portfolio in TypeScript and used it to build the menus, previews and case studies.",
    project: web,
  },
  {
    name: "Android", body: "#68d398", ink: "#0f302f", icon: siAndroid.path,
    example: "I tested mobile recognition flows for a recycling app and checked barcode results with and without a connection.",
    project: "keepitgreen",
  },
  {
    name: "Azure", body: "#0574cb", ink: "#f5faff", icon: azureMark,
    example: "I evaluated Azure Speech for Finnish narration, comparing voice options, data handling and commercial use rights.",
    project: "azure-speech-evaluation",
  },
  {
    name: "Git", body: "#fa5938", ink: "#fff4ed", icon: siGit.path,
    example: "I use Git to track changes to this site. A push to the main branch runs checks and publishes it to GitHub Pages.",
    project: web,
  },
  {
    name: "Cybersecurity", body: "#435681", ink: "#adf6ff",
    icon: "M12 0 22 4v7q0 8-10 13Q2 19 2 11V4zm-2 16.8 8-8-1.6-1.6-6.4 6.4-3-3-1.6 1.6z",
    example: "I checked that the firewall blocked SSH while allowing ping, then compared the evidence in alerts and packet captures.",
    project: lab,
  },
  {
    name: "MySQL", body: "#0b97ab", ink: "#f7ffff", icon: siMysql.path,
    example: "I used MySQL to store country coordinates, airport data and leaderboard scores for a geography game.",
    project: game,
  },
  {
    name: "IoT", body: "#ee7841", ink: "#301929",
    icon: "M0 7Q12 -3 24 7L22 9Q12 1 2 9zm4 4Q12 4 20 11L18 13Q12 8 6 13zm4 4Q12 11 16 15L14 17Q12 15 10 17zm2 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
    example: "I connected the dispenser to a LoRa-E5 module to report events such as calibration, dispensing and an empty wheel.",
    project: dispenser,
  },
  {
    name: "Docker", body: "#0875bd", ink: "#f0fdff", icon: dockerMark,
    example: "Our team ran Containerlab on Linux with Docker. I configured the network and investigated connectivity issues.",
    project: lab,
  },
  {
    name: "Testing", body: "#9bc0ff", ink: "#1b2546",
    icon: "M7 0H17V2H15.8V8L22.5 19.5Q24 23 20 23H4Q0 23 1.5 19.5L8.2 8V2H7ZM10.4 2V8.6L7.4 14H16.6L13.6 8.6V2Z",
    example: "I compared the same barcode scans online and offline and documented the steps to reproduce recognition issues.",
    project: "keepitgreen",
  },
  {
    name: "REST APIs", body: "#24b48b", ink: "#e9fff7",
    icon: "M7 5 0 12l7 7 1.8-2L4 12l4.8-5zM17 5l7 7-7 7-1.8-2 4.8-5-4.8-5zM13 3h2.7l-4.5 18H8.5z",
    example: "KeepItGreen uses a Fastify REST API. I checked that offline barcode lookups returned the same guidance as online searches.",
    project: "keepitgreen",
  },
];
