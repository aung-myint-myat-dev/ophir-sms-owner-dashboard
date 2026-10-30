<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class InventoryController extends Controller
{
    public function __construct(protected User $user)
    {
    }

    public function index()
    {
        $user = $this->user
                    ->with('company.package')
                    ->where('id',Auth::user()->id)
                    ->first();

        if(!$user){
            abort(404,"User is not register");
        }

        $header = [
            'alg' => 'RS256',
            'typ' => 'JWT'
        ];

        $payload = [
            'iss' => 'business_management',
            'core_user_id' => $user->id,
            'core_user_name' => $user->name,
            'role' => $user->role,
            'company_id' => $user->company_id,
            'company_name' => $user->company?->company_name,
            'package_name' => $user->company?->package?->package_name,
            'total_branches' => $user->company?->no_of_branches,
            'secret' => 'l4NlKSY3c',
            'exp' => now()->addHour()->timestamp
        ];

        $encodeHeader = $this->base64UrlEncode(json_encode($header));
        $encodePayload = $this->base64UrlEncode(json_encode($payload));

        $singingInput = $encodeHeader.'.'.$encodePayload;

        $privateKey = storage_path('app/private/private.pem');
        if(!file_exists($privateKey)){
            abort(500,'Private key not found');
        }
        $privateKeyPem = file_get_contents($privateKey);
        $passphrase = 'b109f3bbbc244eb82441917ed06d618b9008dd09b3befd1b5e07394c706a';
        $privateKeyResource = openssl_pkey_get_private($privateKeyPem,$passphrase);
        if(!$privateKeyResource){
            abort(500, 'Failed to load private key. Check passphrase or key format.');
        }

        $signature = '';
        $success = openssl_sign($singingInput,$signature,$privateKeyResource,OPENSSL_ALGO_SHA256);
        if(!$success){
            abort(500, 'Failed to sign JWT');
        }

        $encodeSignature = $this->base64UrlEncode($signature);
        $jwtToken = $singingInput.'.'.$encodeSignature;

        dd($jwtToken);

        $baseUrl = rtrim(config('services.inventory.url'),'/');
        $inventoryUrl = $baseUrl.'?token='.urlencode($jwtToken);

        return redirect()->away($inventoryUrl);
    }

    private function base64UrlEncode($data){
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

}
