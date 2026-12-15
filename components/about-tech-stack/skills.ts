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
