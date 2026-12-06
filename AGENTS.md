# Architecture rules

- Keep the announcement notification inside BrowserRouter and outside Routes so it can navigate to Stories and remain dismissed during client-side navigation; show it on the initial home-page visit only.