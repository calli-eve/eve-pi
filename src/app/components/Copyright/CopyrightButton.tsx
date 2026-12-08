import { Box, Button, Tooltip } from "@mui/material";
export const CopyrightButton = () => {
  return (
    <Box>
      <Tooltip
        title={`
          EVE Online and the EVE logo are the registered trademarks of Fenris Creations (formerly CCP Games). All rights are reserved worldwide. All other trademarks are the property of their respective owners. EVE Online, the EVE logo, EVE and all associated logos and designs are the intellectual property of Fenris Creations. All artwork, screenshots, characters, vehicles, storylines, world facts or other recognizable features of the intellectual property relating to these trademarks are likewise the intellectual property of Fenris Creations. Fenris Creations has granted permission to EVE PI to use EVE Online and all associated logos and designs for promotional and information purposes on its website but does not endorse, and is not in any way affiliated with, EVE PI. Fenris Creations is in no way responsible for the content on or functioning of this website, nor can it be liable for any damage arising from the use of this website.
        `}
      >
        <Button
          href="https://support.eveonline.com/hc/en-us/articles/8563917741084-EVE-Online-Content-Creation-Terms-of-Use"
          target="_blank"
          style={{ width: "100%" }}
          sx={{ color: "white", display: "block" }}
        >
          Fenris ©
        </Button>
      </Tooltip>
    </Box>
  );
};
