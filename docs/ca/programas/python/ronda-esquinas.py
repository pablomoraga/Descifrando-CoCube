from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

cantonades = [(40, 40, 60), (260, 40, 64), (260, 160, 67), (40, 160, 72)]
for x, y, nota in cantonades:
    robot.ves_a(x, y, 45)
    robot.nota(nota, 200)
