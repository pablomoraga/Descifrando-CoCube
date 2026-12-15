from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    robot.pantalla(ROJO)
    robot.espera(3)
    robot.pantalla(VERDE)
    robot.espera(3)
    robot.pantalla(AMARILLO)
    robot.espera(1)
