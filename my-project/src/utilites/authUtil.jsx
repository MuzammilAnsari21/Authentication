export function tokenExpire(){
    const getexpire = localStorage.getItem('expiryTime')
    if (!getexpire) return true;
    return Date.now() > Number(getexpire)
}

export function clearAuth(){
    localStorage.removeItem('token')
    localStorage.removeItem('expiryTime')
}