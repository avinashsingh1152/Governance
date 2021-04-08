import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class SessionService {
    constructor() {}

    private _get(key) {
        return sessionStorage.getItem(key);
    }

    private _save(key, value) {
        return sessionStorage.setItem(key, value);
    }

    private _remove(key) {
        return sessionStorage.removeItem(key);
    }

    private _clear() {
        return sessionStorage.clear();
    }

    public api = {
        session: {
            get: this._get,
            set:this._save,
            remove: this._remove,
            clear:this._clear
        }
    }
}