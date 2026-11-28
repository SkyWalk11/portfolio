<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>CSRF + session check</title>
    <style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem}input,button{font:inherit;padding:.4rem .6rem}.ok{color:#15803d}.bad{color:#b91c1c}</style>
</head>
<body>
    <h1>Form POST with CSRF</h1>
    <p>Successful posts this session: <strong id="count">{{ $count }}</strong></p>
    @if (session('saved'))
        <p class="ok" role="status">Saved “{{ session('saved') }}” — the CSRF token and session cookie made the round trip.</p>
    @endif
    @error('note')
        <p class="bad" role="alert">{{ $message }}</p>
    @enderror
    <form method="post" action="{{ url('/csrf') }}">
        @csrf
        <label for="note">Note</label>
        <input id="note" name="note" maxlength="80" required>
        <button type="submit">Post</button>
    </form>
    <p><a href="{{ url('/') }}">Welcome page</a> · <a href="{{ url('/version') }}">/version</a></p>
</body>
</html>
