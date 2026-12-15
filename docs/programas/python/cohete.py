from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for cuenta in range(5, 0, -1):
    robot.pantalla(NEGRO)
    robot.texto(cuenta, tam=12, color=AMARILLO)
    robot.nota(60, 150)
    robot.espera(0.6)
robot.pantalla(NARANJA)
for i in range(12):
    robot.nota(60 + i * 2, 60)
