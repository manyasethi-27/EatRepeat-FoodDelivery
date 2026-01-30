import { NextResponse } from 'next/server';
import { getUsers, createUser } from '@/lib/db-utils';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, password } = body;

        if (!name || !email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const users = await getUsers();
        if (users.find((u: any) => u.email === email)) {
            return NextResponse.json({ error: "User already exists" }, { status: 409 });
        }

        const newUser = { id: Date.now().toString(), name, email, password };
        await createUser(newUser);

        return NextResponse.json({ success: true, user: { name, email } });
    } catch (error) {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
