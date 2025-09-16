#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
const readline = require('readline');
const { Chalk } = require('chalk'); // 引入 chalk v5
const chalk = new Chalk();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// 定义颜色
const green = chalk.green;
const red = chalk.red;
const gray = chalk.gray; // Added gray color

// 单选按钮选项
const options = [
  { name: 'test', message: '测试环境' },
  { name: 'prod', message: '生产环境' },
];

async function main() {
  // 1. 提示用户输入版本号
  const version = await new Promise((resolve) => {
    rl.question(green('请输入版本号: '), (input) => {
      resolve(input);
    });
  });

  // 2. 验证版本号格式
  const versionRegex = /^(\d+\.)?(\d+\.)?(\d+)(-(alpha|beta|rc)\.\d+)?$/;
  if (!versionRegex.test(version)) {
    console.error(red('错误：版本号格式不正确，请输入数字和符号组合'));
    process.exit(1);
  }

  // 3. 使用单选按钮提示用户选择环境
  const environment = await new Promise((resolve) => {
    let selectedIndex = 0;

    function displayOptions() {
      console.clear();
      console.log(green('请选择环境：'));
      options.forEach((option, index) => {
        const bullet = index === selectedIndex ? green('●') : gray('○'); // Use ● and ○
        console.log(`${bullet} ${option.message}`);
      });
    }

    displayOptions();

    // 使用 readline 的按键事件来监听上下箭头和空格键
    rl.input.on('keypress', (key, { name }) => {
      if (name === 'up') {
        selectedIndex = Math.max(0, selectedIndex - 1);
        displayOptions();
      } else if (name === 'down') {
        selectedIndex = Math.min(options.length - 1, selectedIndex + 1);
        displayOptions();
      } else if (key === ' ') {
        // 空格键选择
        resolve(options[selectedIndex].name);
        rl.input.removeAllListeners('keypress'); // 移除监听器，防止多次触发
      }
    });
  });

  // 4. 确定构建命令
  let buildCommand;
  if (environment === 'test') {
    buildCommand = 'pnpm run build:test';
  } else if (environment === 'prod') {
    buildCommand = 'pnpm run build:no-cache';
  } else {
    console.error(red('错误：无效的环境选择，请输入 test 或 prod。'));
    process.exit(1);
  }
  rl.close();

  // 5. 写入版本号到文件中
  const versionFilePath = path.resolve(__dirname, 'public', 'version.js');
  try {
    await fs.promises.writeFile(versionFilePath, `export const version = "${version}";`, 'utf-8');
    console.log(green(`版本号写入到 ${versionFilePath}`));
  } catch (error) {
    console.error(red('写入版本号文件失败:'), error);
    console.error(red('File write error details:'), error); // 打印完整的 error 对象
    // 这里不退出，允许构建继续，但你需要根据你的项目需求决定是否退出
  }

  // 6. 执行构建命令
  console.log(green(`开始执行构建命令: ${buildCommand}`));
  try {
    execSync(buildCommand, { stdio: 'inherit' });
    console.log(green('构建完成。'));
  } catch (error) {
    console.error(red('构建失败:'), error);
    console.error(red('ExecSync error details:'), error); // 打印完整的 error 对象
    process.exit(1);
  }

  // 7. 压缩文件
  const outputDir = path.resolve(__dirname, 'dist');
  const zipFileName = `build_v${version}.zip`;
  const zipFilePath = path.resolve(__dirname, zipFileName);

  console.log(green(`开始压缩文件到: ${zipFilePath}`));

  const output = fs.createWriteStream(zipFilePath);
  const archive = archiver('zip', {
    zlib: { level: 9 },
  });

  output.on('close', () => {
    console.log(green(`压缩完成，文件大小: ${archive.pointer()} bytes`));
  });

  archive.on('error', (err) => {
    console.error(red('压缩失败:'), err);
    console.error(red('Archiver error details:'), err); // 打印完整的 error 对象
    process.exit(1);
  });

  archive.pipe(output);
  archive.directory(outputDir, false);
  await archive.finalize();

  console.log(green('所有操作完成！'));
}

main();
