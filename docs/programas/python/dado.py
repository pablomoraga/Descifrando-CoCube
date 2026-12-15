from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for vez in range(8):
    dado = random.randint(1, 6)
    robot.pantalla(NEGRO)
    robot.texto(dado, 48, tam=14)
robot.pantalla(ROJO)
robot.texto(dado, 48, tam=14)
