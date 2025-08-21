// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./database.mjs";

async function getUserData(id) {
  if (isNaN(id) || id === undefined) throw new Error(`Incorrect ID provided`);
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };
  try {
    const getDBName = await central(id);
    const userPublicData = dbs[getDBName](id);
    const userPrivateData = vault(id);
    const userData = await Promise.all([userPublicData, userPrivateData]);
    return {
      id: id,
      ...userData[1],
      ...userData[0],
    };
  } catch (error) {
    console.error("❌ error: ", error.message);
    process.exit(1);
  }
}
console.log(await getUserData(15));

/*****
 * 
 * 
 * {
    id: number,
    name: string,
    username: string,
    email: string,
    address: {
      street: string,
      suite: string,
      city: string,
      zipcode: string,
      geo: {
        lat: string,
        lng: string
      }
    },
    phone: string,
    website: string,
    company: {
      name: string,
      catchPhrase: string,
      bs: string
    }
}
 */
