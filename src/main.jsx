import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import logoFavicon from './assets/LOGO.png'

const theme = createTheme({
  palette: {
    primary: { main: '#896C6C' },
    secondary: { main: '#E5BEB5' },
    // use a soft background (3rd and 4th color)
    background: { default: '#F5FAE1', paper: '#ffffff' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* set favicon dynamically so Vite-built asset is used */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          try{
            var link = document.querySelector("link[rel*='icon']") || document.createElement('link');
            link.type = 'image/png'; link.rel = 'icon'; link.href = '${logoFavicon}';
            document.getElementsByTagName('head')[0].appendChild(link);
          }catch(e){}
        })();
      ` }} />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
