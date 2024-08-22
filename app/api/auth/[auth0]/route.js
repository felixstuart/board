import { NextResponse } from 'next/server';
import getAuth0 from '../auth0';

function authHandlers(req) {
    const { searchParams } = new URL(req.url);
    console.log(searchParams.get('baseUrl'));
    const auth0 = getAuth0(searchParams.get('baseUrl') || process.env.AUTH0_BASE_URL);
    return auth0.handleLogin(req);
}
export const GET = (req) => authHandlers(req);