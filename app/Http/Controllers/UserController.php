<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function __construct(protected User $user)
    {
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string'
        ]);

        $user = $this->user
                    ->with('company')
                    ->where('email',$request->email)
                    ->first();

        if(!$user){
            return sendResponse(null,404,'User is not registered');
        }

        if(!Hash::check($request->password,$user->password)){
            return sendResponse(null,401,'Password not match');
        }

        Auth::login($user);
        $request->session()->regenerate();

        $data = [
            'user' => $user,
            'session_id' => $request->session()->getId()
        ];

        return sendResponse($data,200,"Login successfully");

    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return sendResponse(null,200,"Logout successfully");
    }

    public function change_password(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string'
        ]);

        $user = $this->user
                    ->where('email',$request->email)
                    ->first();

        if(!$user){
            return sendResponse(null,404,"User is not registered");
        }
        $user->password = Hash::make($request->password);
        $user->save();

        return sendResponse($user,200,"Password Changed successfully!");
    }
}
