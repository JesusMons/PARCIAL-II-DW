import { faker } from "@faker-js/faker";
import { sequelize } from "../database/db";
import { Jm_Author } from "../models/Jm_Author";
import { JmNews } from "../models/Jm_News";

const STATUS_VALUES: Array<"ACTIVE" | "INACTIVE"> = ["ACTIVE", "INACTIVE"];

async function seedAuthors() {
  const authorsPayload = Array.from({ length: 50 }, () => ({
    name: faker.person.fullName(),
    status: faker.helpers.arrayElement(STATUS_VALUES),
  }));

  return Jm_Author.bulkCreate(authorsPayload);
}

async function seedNews(authorIds: number[]) {
  const newsPayload = Array.from({ length: 50 }, () => ({
    abstract: faker.lorem.sentence({ min: 8, max: 16 }),
    content_news: faker.lorem.paragraphs({ min: 2, max: 4 }),
    author_id: faker.helpers.arrayElement(authorIds),
    status: faker.helpers.arrayElement(STATUS_VALUES),
  }));

  return JmNews.bulkCreate(newsPayload);
}

export async function runSeed() {
  try {
    await sequelize.authenticate();

    const authors = await seedAuthors();
    const authorIds = authors.map((author) => author.id);

    await seedNews(authorIds);

    console.info("Seeding completed successfully.");
  } catch (error) {
    console.error("Error during seeding:", error);
    throw error;
  } finally {
    await sequelize.close();
  }
}

void runSeed();
