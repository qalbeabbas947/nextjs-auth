import { NextResponse } from "next/server";

export async function POST( request: Request) {
    const {email, password} = await request.json();

    if( email === "admin@admin.com" && password === "1234" ) {
        const response = NextResponse.json({
            message: "Login Successful",
        });

        response.cookies.set( "auth", "true", {
            httpOnly: true,
            path: "/"
        });

        return response;
    }

    NextResponse.json({
        message: "Invalid Credentials"
    },{
        status: 401
    });
}