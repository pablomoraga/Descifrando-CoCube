"""cocube_taller: órdenes sencillas en español para manejar CoCube con Python desde el ordenador.

Usa la biblioteca «cocube» (pip install cocube). Antes hay que cargar en el robot el programa
servidor: las instrucciones están en la web «Descifrando CoCube», apartado Conoce CoCube.

    from cocube_taller import *
    robot = Robot("QCQ")        # las tres letras que muestra tu robot al encenderse
    robot.imagen("happy")
    robot.avanza(1000)
"""
import random
import time
from cocube import CoCube

ROJO, VERDE, AZUL, AMARILLO = 0xE62828, 0x28BE50, 0x286EF0, 0xFFD228
NARANJA, MORADO, BLANCO, NEGRO = 0xFF8C1E, 0x9646DC, 0xFFFFFF, 0x000000


class Robot(CoCube):
    def __init__(self, letras, espera=8):
        super().__init__()
        for nombre in self.discover(espera):
            if nombre and nombre.endswith(letras):
                self.connect(nombre, espera)
                return
        raise SystemExit("No encuentro el robot %s. ¿Está encendido y sin conectar a MicroBlocks?" % letras)

    def orden(self, bloque, *datos, tiempo=60):
        """Ejecuta un bloque del robot y espera a que termine."""
        return self.request(bloque, list(datos), callType="blocking_call", timeout=tiempo)

    # --- ruedas
    def avanza(self, ms, velocidad=40): self.orden("CoCube move for millisecs", "forward", velocidad, ms)
    def retrocede(self, ms, velocidad=40): self.orden("CoCube move for millisecs", "backward", velocidad, ms)
    def izquierda(self, ms, velocidad=30): self.orden("CoCube rotate for millisecs", "left", velocidad, ms)
    def derecha(self, ms, velocidad=30): self.orden("CoCube rotate for millisecs", "right", velocidad, ms)
    def ruedas(self, izquierda, derecha): self.orden("CoCube set wheel", izquierda, derecha)
    def frena(self): self.orden("CoCube wheels break")

    # --- con tapete
    def pasos(self, cuantos, velocidad=40): self.orden("CoCube move by step", "forward", velocidad, cuantos)
    def gira(self, grados, velocidad=30):
        """Grados positivos, a la izquierda; negativos, a la derecha."""
        self.orden("CoCube rotate by degree", "left" if grados > 0 else "right", velocidad, abs(grados))
    def mira(self, angulo, velocidad=30): self.orden("CoCube rotate to angle", angulo, velocidad)
    def ve_a(self, x, y, velocidad=40): self.orden("CoCube move to target", x, y, velocidad)
    def donde(self):
        """Devuelve x, y, ángulo."""
        return self.position_x, self.position_y, self.position_direction
    def en_tapete(self): return str(self.orden("CoCube On The Mat")).strip().lower() == "true"

    # --- pantalla y sonido
    def imagen(self, nombre):
        """heart, happy, sad, angry, asleep, surprised, yes, no..."""
        self.orden("led_displayImage", nombre)
    def pantalla(self, color): self.orden("[tft:rect]", 0, 0, 240, 240, color)
    def texto(self, t, y=100, color=BLANCO, tam=5):
        """Escribe centrado. Sin tildes ni comas."""
        t = str(t)
        self.orden("[tft:text]", t, max(0, 120 - len(t) * 3 * tam), y, color, tam, 0)
    def borra(self): self.orden("[tft:clear]")
    def nota(self, midi, ms=300): self.orden("playMIDIKey", midi, ms)
    def espera(self, segundos): time.sleep(segundos)
