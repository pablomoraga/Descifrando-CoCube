"""cocube_taller: ordres senzilles en català per manejar CoCube amb Python des de l'ordinador.

Fa servir la biblioteca «cocube» (pip install cocube). Abans cal carregar al robot el programa
servidor: les instruccions són al web «Descifrando CoCube», apartat Coneix CoCube.

    from cocube_taller import *
    robot = Robot("QCQ")        # les tres lletres que mostra el teu robot en engegar-se
    robot.imatge("happy")
    robot.avanca(1000)
"""
import random
import time
from cocube import CoCube

VERMELL, VERD, BLAU, GROC = 0xE62828, 0x28BE50, 0x286EF0, 0xFFD228
TARONJA, LILA, BLANC, NEGRE = 0xFF8C1E, 0x9646DC, 0xFFFFFF, 0x000000


class Robot(CoCube):
    def __init__(self, lletres, espera=8):
        super().__init__()
        for nom in self.discover(espera):
            if nom and nom.endswith(lletres):
                self.connect(nom, espera)
                return
        raise SystemExit("No trobo el robot %s. Està engegat i sense connectar a MicroBlocks?" % lletres)

    def ordre(self, bloc, *dades, temps=60):
        """Executa un bloc del robot i espera que acabi."""
        return self.request(bloc, list(dades), callType="blocking_call", timeout=temps)

    # --- rodes
    def avanca(self, ms, velocitat=40): self.ordre("CoCube move for millisecs", "forward", velocitat, ms)
    def recula(self, ms, velocitat=40): self.ordre("CoCube move for millisecs", "backward", velocitat, ms)
    def esquerra(self, ms, velocitat=30): self.ordre("CoCube rotate for millisecs", "left", velocitat, ms)
    def dreta(self, ms, velocitat=30): self.ordre("CoCube rotate for millisecs", "right", velocitat, ms)
    def rodes(self, esquerra, dreta): self.ordre("CoCube set wheel", esquerra, dreta)
    def frena(self): self.ordre("CoCube wheels break")

    # --- amb tapet
    def passos(self, quants, velocitat=40): self.ordre("CoCube move by step", "forward", velocitat, quants)
    def gira(self, graus, velocitat=30):
        """Graus positius, a l'esquerra; negatius, a la dreta."""
        self.ordre("CoCube rotate by degree", "left" if graus > 0 else "right", velocitat, abs(graus))
    def mira(self, angle, velocitat=30): self.ordre("CoCube rotate to angle", angle, velocitat)
    def ves_a(self, x, y, velocitat=40): self.ordre("CoCube move to target", x, y, velocitat)
    def on(self):
        """Torna x, y, angle."""
        return self.position_x, self.position_y, self.position_direction
    def al_tapet(self): return str(self.ordre("CoCube On The Mat")).strip().lower() == "true"

    # --- pantalla i so
    def imatge(self, nom):
        """heart, happy, sad, angry, asleep, surprised, yes, no..."""
        self.ordre("led_displayImage", nom)
    def pantalla(self, color): self.ordre("[tft:rect]", 0, 0, 240, 240, color)
    def text(self, t, y=100, color=BLANC, mida=5):
        """Escriu centrat. Sense accents ni comes."""
        t = str(t)
        self.ordre("[tft:text]", t, max(0, 120 - len(t) * 3 * mida), y, color, mida, 0)
    def esborra(self): self.ordre("[tft:clear]")
    def nota(self, midi, ms=300): self.ordre("playMIDIKey", midi, ms)
    def espera(self, segons): time.sleep(segons)
