import { AccessToken } from "@/types";
import { IconButton, Stack, Tooltip, Typography, styled, useTheme } from "@mui/material";
import { PlanetCard } from "./PlanetCard";
import { NoPlanetCard } from "./NoPlanetCard";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { PlanetTableRow } from "./PlanetTableRow";
import { Settings } from "@mui/icons-material";
import { PlanetCalculations } from "@/types/planet";

const StackItem = styled(Stack)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.custom.compactMode ? theme.spacing(1) : theme.spacing(2),
  textAlign: "left",
  justifyContent: "center",
  alignItems: "center",
}));

const PlanetaryIteractionTable = ({
  character,
  planetDetails,
}: {
  character: AccessToken;
  planetDetails: Record<number, PlanetCalculations>;
}) => {
  const theme = useTheme();

  if (character.needsLogin)
    return (
      <p style={{ color: "red" }}>
        Character token has expired. Relogin to fix.
      </p>
    );

  return (
    <StackItem sx={{ width: "100%" }}>
      <TableContainer component={Paper} sx={{ width: '100%' }}>
        <Table size="small" aria-label="a dense table" sx={{ width: '100%' }}>
          <TableHead>
            <TableRow>
              <TableCell width="8%">
                <Typography sx={{ fontSize: theme.custom.smallText }}>
                  Planet
                </Typography>
              </TableCell>
              <TableCell width="2%">
                <Tooltip title="Command center upgrade level">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>CC</Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="24%">
                <Tooltip title="Extractor status and products">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    Extraction
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="20%">
                <Tooltip title="What factories are producing">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    Production
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="20%">
                <Tooltip title="What imports factories need from outside">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    Imports
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="20%">
                <Tooltip title="What exports factories are producing">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    Exports
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="2%">
                <Tooltip title="Is planet ecluded from totals">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>Excluded</Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="2%">
                <Tooltip title="How many units per hour factories are producing on this planet">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>uph</Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="4%" align="right">
                <Tooltip title="How many million ISK per month this planet is exporting (Jita sell min)">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    ISK/M
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell width="10%">
                <Tooltip title="Storage facility fill rate">
                  <Typography sx={{ fontSize: theme.custom.smallText }}>
                    Storage%
                  </Typography>
                </Tooltip>
              </TableCell>
              <TableCell>
                <Tooltip title="Planet settings">
                <IconButton aria-label="settings">
                  <Settings fontSize="small" />
                </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {character.planets.map((planet) => (
              <PlanetTableRow
                key={`${character.character.characterId}-${planet.planet_id}`}
                planet={planet}
                character={character}
                planetDetails={planetDetails[planet.planet_id]}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </StackItem>
  );
};

const PlanetaryInteractionIconsRow = ({
  character,
  planetDetails,
}: {
  character: AccessToken;
  planetDetails: Record<number, PlanetCalculations>;
}) => {
  return (
    <StackItem>
      <Stack spacing={2} direction="row" sx={{ flexWrap: "wrap" }}>
        {character.planets.map((planet) => (
          <PlanetCard
            key={`${character.character.characterId}-${planet.planet_id}`}
            planet={planet}
            character={character}
            planetDetails={planetDetails[planet.planet_id]}
          />
        ))}
        {Array.from(Array(6 - character.planets.length).keys()).map((i, id) => (
          <NoPlanetCard
            key={`${character.character.characterId}-no-planet-${id}`}
          />
        ))}
      </Stack>
    </StackItem>
  );
};

export const PlanetaryInteractionRow = ({
  character,
  planetDetails,
}: {
  character: AccessToken;
  planetDetails: Record<number, PlanetCalculations>;
}) => {
  const theme = useTheme();

  return theme.custom.compactMode ? (
    <div style={{ marginTop: "1.2rem" }}><PlanetaryInteractionIconsRow character={character} planetDetails={planetDetails} /></div>
  ) : (
    <div style={{ marginTop: "1.4rem" }}><PlanetaryIteractionTable character={character} planetDetails={planetDetails} /></div>
  );
};
