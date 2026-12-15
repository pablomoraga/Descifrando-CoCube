from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    x, y, angulo = robot.donde()
    if x < 150:
        robot.pantalla(AZUL)
        robot.texto("MAR")
    else:
        robot.pantalla(VERDE)
        robot.texto("MONTE")
