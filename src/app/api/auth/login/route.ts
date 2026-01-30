import { NextResponse } from 'next/server';
import { getUsers } from '@/lib/db-utils';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        const users = await getUsers();
        const user = users.find((u: any) => u.email === email && u.password === password);

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // In a real app we'd set a session cookie here
        // For now we just return success
        return NextResponse.json({ success: true, user: { name: user.name, email: user.email } });
    } catch (error) {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
