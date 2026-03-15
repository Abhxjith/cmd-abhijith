#!/usr/bin/env node

import chalk from 'chalk';
import ora from 'ora';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function typeText(text, colorFn = chalk.green, speed = 30) {
  for (const char of text) {
    process.stdout.write(colorFn(char));
    await sleep(speed);
  }
  console.log();
}

async function main() {
  console.log(); // Empty line for breathing room

  const spinner = ora({
    text: chalk.green('checking curiosity...'),
    color: 'green'
  }).start();

  await sleep(1500);

  spinner.succeed(chalk.green('curiosity confirmed.'));
  console.log();

  await sleep(1000);
  
  await typeText("oh, so you're curious?");
  await sleep(1000);
  
  await typeText("i respect your time, so i'll keep this short.");
  console.log();
  await sleep(1000);

  await typeText("name? Abhijith Jinnu");
  await sleep(1000);
  await typeText("product-first software engineer");
  console.log();
  await sleep(1000);

  await typeText("strengths?");
  await sleep(500);
  await typeText("• product minded engineering");
  await sleep(200);
  await typeText("• ux thinking");
  await sleep(200);
  await typeText("• strong problem solving");
  console.log();
  await sleep(1500);

  await typeText("looks cool doesnt it? almost The Matrix-esque?");
  console.log();
  await sleep(1500);

  await typeText("my stack?");
  await typeText("react • python • flutter • react native • next • node • figma ");
  console.log();
  await sleep(1000);

  await typeText("proof");
  await sleep(500);

  await typeText("• launched multiple products and 4 chrome extensions");
  await typeText("• solo launch that reached top 20 on product hunt");
  await typeText("• characters on giphy with 200M+ views");
  await typeText("• worked remotely with US startups");
  console.log();
  await sleep(1500);

  await typeText("you want to know me MORE? ");
  await sleep(500);
  await typeText("ummmm");
  await sleep(500);
  await typeText("i think it's best if you talk to my (AI) Agent");
  console.log();
  await sleep(1000);

  await typeText('call "me"');
  await typeText("+1 (724) 381 3028", chalk.white);
  console.log();
  await sleep(1000);

  await typeText("also my resume.");
  await typeText("https://drive.google.com/file/d/1uhOENgkKV6xx6_hcPXUnGjzjLA2mRLzl/view?usp=sharing", chalk.white);
  console.log();
  await sleep(1000);

  await typeText("email: abhijithjinnu1@gmail.com", chalk.white);
  console.log();
  await sleep(1000);

  await typeText("This is me.");
  await sleep(400);
  await typeText("Who are you?");
  console.log();
}

main().catch(console.error);
