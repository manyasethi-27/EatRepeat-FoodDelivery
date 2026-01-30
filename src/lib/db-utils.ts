import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/lib/db.json');

export async function getDb() {
    const fileData = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(fileData);
}

export async function writeDb(data: any) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Helpers
export async function getRestaurants() {
    const db = await getDb();
    return db.restaurants;
}

export async function getRestaurantById(id: string) {
    const db = await getDb();
    return db.restaurants.find((r: any) => r.id.toString() === id);
}

export async function getUsers() {
    const db = await getDb();
    return db.users;
}

export async function createUser(user: any) {
    const db = await getDb();
    db.users.push(user);
    await writeDb(db);
    return user;
}

export async function createOrder(order: any) {
    const db = await getDb();
    db.orders.push(order);
    await writeDb(db);
    return order;
}
