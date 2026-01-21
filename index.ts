import { Workbook } from "@cj-tech-master/excelts";

const main = async () => {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error("Usage: npx ts-node index.ts <input.xlsx>");
    process.exit(1);
  }

  const outputPath = inputPath.replace(/\.xlsx$/, "-output.xlsx");

  const workbook = new Workbook();
  await workbook.xlsx.readFile(inputPath);
  await workbook.xlsx.writeFile(outputPath);

  console.log(`Saved to ${outputPath}`);
};

main();
