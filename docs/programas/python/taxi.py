from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for viaje in range(5):
    x = random.randint(30, 270)
    y = random.randint(30, 170)
    robot.ve_a(x, y, 45)
    robot.nota(65, 120)
