from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for vez in range(3):
    for nota in range(60, 84, 2):      # sube
        robot.nota(nota, 40)
    for nota in range(84, 60, -2):     # baja
        robot.nota(nota, 40)
