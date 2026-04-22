//import { faker } from '@faker-js/faker';
const { faker } = require('@faker-js/faker');


//export const demoOutput = faker.person.fullName();
export const demoOutput = faker.phone.number({ style: 'national' });

export function generateDynamicTestData(count: number) {
  const testData = [];
  for (let i = 0; i < count; i++) {
    testData.push({
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phoneNumber: faker.phone.number('###-###-####'),
    });
  }
  return testData;
}

export function exportToJson(data: any, filename: string) {
  const jsonData = JSON.stringify(data, null, 2);
  require('fs').writeFileSync(filename, jsonData, 'utf-8');
}

export function exportToCsv(data: any[], filename: string) {
  const csvData = data.map(row => Object.values(row).join(',')).join('\n');
  require('fs').writeFileSync(filename, csvData, 'utf-8');
}
